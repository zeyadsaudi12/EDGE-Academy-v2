"""Render the original EDGE dashboard robot with an orthographic SDF renderer.

Requires numpy and Pillow. The output is a transparent WebP.
"""
from pathlib import Path
import numpy as np
from PIL import Image

SIZE = 760
ROOT = Path(__file__).resolve().parents[2]


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def box(p, center, half, radius):
    q = np.abs(p - center) - np.array(half) + radius
    return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(np.max(q, axis=-1), 0) - radius


def sphere(p, center, radius):
    return np.linalg.norm(p - center, axis=-1) - radius


def capsule(p, a, b, radius):
    a, b = np.array(a), np.array(b)
    pa, ba = p - a, b - a
    t = np.clip(np.sum(pa * ba, axis=-1) / np.dot(ba, ba), 0, 1)
    return np.linalg.norm(pa - t[:, None] * ba, axis=-1) - radius


def cylinder_x(p, center, radius, depth):
    q = p - center
    d = np.stack((np.linalg.norm(q[:, 1:], axis=1) - radius, np.abs(q[:, 0]) - depth), axis=1)
    return np.linalg.norm(np.maximum(d, 0), axis=1) + np.minimum(np.max(d, axis=1), 0)


def scene(p):
    n = len(p)
    dist = np.full(n, 100.0)
    mat = np.zeros(n, dtype=np.int32)

    def add(d, m):
        nonlocal dist, mat
        take = d < dist
        dist = np.where(take, d, dist)
        mat = np.where(take, m, mat)

    # Ceramic shell, dark visor, luminous features and brushed joints.
    add(box(p, (0, .63, 0), (.87, .57, .48), .23), 0)
    add(box(p, (0, .63, .435), (.73, .41, .14), .15), 1)
    for x in (-.29, .29):
        add(box(p, (x, .70, .566), (.095, .155, .045), .043), 3)
        add(sphere(p, (x - .025, .77, .605), .027), 4)
    add(capsule(p, (-.13, .40, .565), (0, .365, .574), .025), 3)
    add(capsule(p, (0, .365, .574), (.13, .40, .565), .025), 3)
    for sign in (-1, 1):
        add(cylinder_x(p, (sign * .87, .63, 0), .24, .105), 2)
        add(cylinder_x(p, (sign * .975, .63, 0), .145, .025), 3)
    add(capsule(p, (.34, 1.10, -.07), (.49, 1.41, -.07), .035), 2)
    add(sphere(p, (.49, 1.44, -.07), .09), 3)
    add(box(p, (0, .035, -.04), (.27, .19, .27), .13), 2)
    add(box(p, (0, -.55, -.05), (.59, .55, .36), .24), 0)
    add(box(p, (0, -.43, .31), (.33, .27, .075), .09), 2)
    add(box(p, (0, -.43, .375), (.25, .19, .035), .04), 1)
    for y in (-.53, -.43, -.33):
        add(box(p, (0, y, .415), (.145, .022, .018), .016), 3)
    for s in (-1, 1):
        add(sphere(p, (s * .61, -.28, -.04), .205), 2)
        add(capsule(p, (s * .67, -.31, -.03), (s * .83, -.69, .09), .155), 0)
        add(sphere(p, (s * .82, -.70, .10), .14), 2)
        add(capsule(p, (s * .80, -.72, .12), (s * .66, -.83, .36), .16), 0)
        add(box(p, (s * .62, -.84, .39), (.16, .15, .15), .09), 2)
        add(box(p, (s * .60, -.83, .49), (.12, .12, .10), .07), 0)
    add(box(p, (0, -1.08, -.05), (.39, .13, .29), .10), 2)
    return dist, mat


def render():
    camera = np.array([2.8, 1.65, 7.0])
    target = np.array([0., .12, 0.])
    forward = unit(target - camera)
    right = unit(np.cross(forward, [0, 1, 0]))
    up = unit(np.cross(right, forward))
    x, y = np.meshgrid(np.linspace(-1.62, 1.62, SIZE), np.linspace(1.62, -1.62, SIZE))
    origins = target + x.ravel()[:, None] * right + y.ravel()[:, None] * up - forward * 4
    travel = np.zeros(len(origins))
    hit = np.zeros(len(origins), dtype=bool)
    active = np.arange(len(origins))
    for _ in range(100):
        if not len(active):
            break
        d, _ = scene(origins[active] + travel[active, None] * forward)
        found = d < .0015
        hit[active[found]] = True
        rest = active[~found]
        travel[rest] += np.maximum(d[~found], .001)
        active = rest[travel[rest] < 8]
    idx = np.flatnonzero(hit)
    p = origins[idx] + travel[idx, None] * forward
    eps = .001
    normal = unit(np.stack([(scene(p + np.eye(3)[i] * eps)[0] -
                             scene(p - np.eye(3)[i] * eps)[0]) for i in range(3)], axis=1))
    _, material = scene(p)
    colors = np.array([[.72, .84, .95], [.022, .065, .14], [.075, .19, .32],
                       [.06, .85, .96], [.85, 1., 1.]])[material]
    ao = np.ones(len(p))
    for offset, weight in ((.035, .22), (.09, .20), (.20, .16), (.38, .10)):
        d, _ = scene(p + normal * offset)
        ao -= weight * np.clip(1 - d / offset, 0, 1)
    illumination = np.full((len(p), 3), .23)
    spec = np.zeros_like(illumination)
    for direction, tint, strength in (([-3, 5, 4], [1., .94, .86], .88),
                                      ([4, 2, 2], [.36, .67, 1.], .65),
                                      ([0, 3, -4], [.18, .85, 1.], .8)):
        light = unit(np.array(direction, dtype=float))
        diffuse = np.maximum(normal @ light, 0)
        illumination += diffuse[:, None] * np.array(tint) * strength
        half = unit(light - forward)
        glossy = np.maximum(normal @ half, 0) ** 45
        spec += glossy[:, None] * np.array(tint) * .55
    fresnel = (1 - np.maximum(normal @ -forward, 0)) ** 3
    rgb = colors * illumination * ao[:, None] + spec + fresnel[:, None] * np.array([.10, .20, .27])
    glow = (material == 3) | (material == 4)
    rgb[glow] = colors[glow] * 1.15 + .08
    rgb = np.clip(rgb, 0, 1) ** (1 / 2.2)
    pixels = np.zeros((SIZE * SIZE, 4), dtype=np.uint8)
    pixels[idx, :3] = (rgb * 255).astype(np.uint8)
    pixels[idx, 3] = 255
    image = Image.fromarray(pixels.reshape(SIZE, SIZE, 4), 'RGBA')
    image = image.resize((560, 560), Image.Resampling.LANCZOS)
    output = ROOT / 'public/assets/images/edge-student-robot.webp'
    image.save(output, 'WEBP', quality=90, method=6)
    print(output)


if __name__ == '__main__':
    render()
