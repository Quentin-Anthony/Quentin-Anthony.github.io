---
title: "Template: The 16 Bytes per Parameter of Mixed-Precision Adam"
date: 2026-12-06
description: "How much GPU memory mixed-precision training with Adam needs per parameter, and how ZeRO divides it across GPUs."
draft: true
---

::: note
This draft shows every element the blog supports: notes, figures, tables, math, code, and footnotes. To start a post, copy this folder to `src/blog/<slug>/` and edit `index.md`. While the front matter has `draft: true`, the post shows in `npm start` and stays off the published site. See the README for details.
:::

This post derives how much GPU memory mixed-precision training with Adam needs for each parameter, and how ZeRO divides that memory across GPUs. By the end, you can compute the training memory of a model from its parameter count and its GPU count.

## A 7B Model on One GPU

Mixed-precision training runs the forward and backward passes in BF16 and keeps an FP32 copy of the weights for the optimizer update. The FP32 copy is called the master weights. Adam also keeps two FP32 values per parameter. The momentum is a running mean of the gradient, and the variance is a running mean of the squared gradient.

Each parameter therefore costs 16 bytes:

| Tensor | Precision | Bytes per parameter |
| --- | --- | --- |
| Weights | BF16 | 2 |
| Gradients | BF16 | 2 |
| Master weights | FP32 | 4 |
| Adam momentum | FP32 | 4 |
| Adam variance | FP32 | 4 |
| Total | | 16 |

A 7B-parameter model needs $7 \times 10^9 \times 16 = 112$ GB for these tensors alone. One H100 has 80 GB of HBM, so the model does not fit on one GPU before we count any activations.[^grads]

![Bar divided into five segments: 2 bytes of BF16 weights, 2 bytes of BF16 gradients, 4 bytes of FP32 master weights, 4 bytes of Adam momentum, and 4 bytes of Adam variance.](bytes-per-param.svg "Memory per parameter in mixed-precision training with Adam. The optimizer state takes 12 of the 16 bytes.")

## The General Formula

Let $\Psi$ be the number of parameters, and let $K$ be the bytes of optimizer state per parameter. For mixed-precision Adam, $K = 12$. The memory for weights, gradients, and optimizer state is

$$
M = (2 + 2 + K)\,\Psi .
$$

## Dividing the Memory with ZeRO

In plain data parallelism, every GPU holds a full copy of all three groups of tensors. ZeRO (the Zero Redundancy Optimizer) removes these duplicate copies by splitting them across the $N$ data-parallel GPUs.[^zero] Each ZeRO stage splits one more group:

$$
M_1 = 4\Psi + \frac{K\Psi}{N}, \qquad
M_2 = 2\Psi + \frac{(2 + K)\,\Psi}{N}, \qquad
M_3 = \frac{(4 + K)\,\Psi}{N}.
$$

ZeRO-1 splits the optimizer state, ZeRO-2 also splits the gradients, and ZeRO-3 also splits the weights. The function below evaluates these formulas for the 7B model on 8 GPUs:

```python
def training_memory_gb(params, gpus, zero_stage, k=12):
    """Weights, gradients, and optimizer state per GPU, in GB (10^9 bytes)."""
    w, g = 2 * params, 2 * params        # BF16 weights and gradients
    opt = k * params                     # FP32 master weights, momentum, variance
    if zero_stage >= 1: opt /= gpus
    if zero_stage >= 2: g /= gpus
    if zero_stage >= 3: w /= gpus
    return (w + g + opt) / 1e9

for stage in range(4):
    print(f"ZeRO-{stage}: {training_memory_gb(7e9, 8, stage):6.2f} GB per GPU")
```

```text
ZeRO-0: 112.00 GB per GPU
ZeRO-1:  38.50 GB per GPU
ZeRO-2:  26.25 GB per GPU
ZeRO-3:  14.00 GB per GPU
```

ZeRO-1 alone brings the 7B model under 80 GB, because the optimizer state is 12 of the 16 bytes.

## Memory Not Counted Here

These formulas count only weights, gradients, and optimizer state. Activations also take memory, and their size grows with the batch size and the sequence length. Communication buffers and allocator fragmentation add more. [Transformer Math 101](https://blog.eleuther.ai/transformer-math/) covers activation memory.

[^grads]: Some frameworks keep the gradients in FP32, which adds 2 bytes per parameter for a total of 18.

[^zero]: Rajbhandari et al., [ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054), SC 2020.
