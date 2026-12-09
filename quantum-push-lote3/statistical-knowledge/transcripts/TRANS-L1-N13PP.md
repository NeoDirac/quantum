# Transcripción VLM — Nota 13pp — The Gamma Function (Lote 1)
**Origen:** PDF escaneado (RICOH) · 3 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n13pp · page-01]

(13") The $\Gamma$ (Gamma) function — Sept 2025 ①

$$\Gamma(z) = \int_0^\infty e^{-t}\, t^{z-1}\, dt$$

**Properties**

When $z - n$ is an integer, $n \equiv$ integer

$f(z) = \Gamma(z+1)$  $\quad \Gamma(z+1) = z\ \Gamma(z)$

$$\Gamma(z+1) = \int_0^\infty e^{-t}\, t^{(z+1)-1}\, dt$$

$$f(z) = \int_0^\infty e^{-t}\, t^{z}\, dt$$

$$\Gamma(1) = \int_0^\infty e^{-t}\, t^{(1-1)}\, dt = \int_0^\infty e^{-t}\, dt$$

$$= -e^{-t}\Big]_0^\infty = -(e^{-\infty} - e^{-0}) = -(0-1) = 1$$

$$\boxed{\Gamma(1) = 1}$$

$$\Gamma(n) = (n-1)!$$

$$\Gamma(z+1) = z \int_0^\infty t^{z}\, e^{-t}\, dt = -t^{z} e^{-t}\Big]_0^\infty$$

$$+ \int_0^\infty z\, t^{z-1}\, e^{-t}\, dt = \lim_{t\to\infty}(-t^{z} e^{-t})$$

$$-(-0^{z} e^{-0})$$

$$\frac{d}{dz}\left(t^{z} e^{-t}\right) = z\, t^{z-1} e^{-t} \qquad + z \int t^{z-1} e^{-t}\, dt$$

$$d\left(t^{z} e^{-t}\right) = z\, t^{z-1} e^{-t}\, dz$$

$$\Rightarrow \int d(\ \ ) = \left(\ \ \right)_0^\infty + \int z\, t^{z-1} e^{-t} = z \int t^{z-1} e^{-t}\, dt$$

$$\Gamma(z+1) = z\ \Gamma(z)$$

--- 
### [n13pp · page-02]

$\Gamma(1+1) = \Gamma(2) = 1\ \Gamma(1) = 1$

$\Gamma(2+1) = \Gamma(3) = 2\ \Gamma(2) = 2 \times 1$

$\Gamma(3+1) = \Gamma(4) = 3\ \Gamma(3) = 3 \times 2 \times 1$

$\Gamma(n+1) = n!$

$\Gamma(\tfrac{1}{2}) = \int_0^\infty e^{-t}\ t^{1/2-1}\ dt = \int_0^\infty e^{-t}\ t^{-1/2}\ dt$

$= \int \dfrac{e^{-t}}{\sqrt{t}}\ dt$

$t = x^2 \qquad x = \sqrt{t}$
$dt = 2x\,dx$
$dt = 2\ t^{1/2}\ dx$

$= \int \dfrac{e^{-x^2}\ 2\ \cancel{t^{1/2}}}{\cancel{t^{1/2}}}\ dx$

$= 2 \int_0^\infty e^{-x^2}\ dx = \int_{-\infty}^{+\infty} e^{-x^2}\ dx = \sqrt{\pi}$

Prove  $\Gamma(n+\tfrac{1}{2}) = \dfrac{1 \cdot 3 \ldots\ (2n-1)}{2^n}\ \Gamma(\tfrac{1}{2})$

$\Gamma(n+\tfrac{1}{2}) = \dfrac{(2n)!}{2^n\ n!}\ \sqrt{\pi}$

$\Gamma\!\left(\dfrac{2n+1}{2}\right)$  $\Gamma(z+1) = z\ \Gamma(z)$

$z+1 = \dfrac{2n+1}{2} \qquad z = \dfrac{2n+1}{2} - 1$

$= \dfrac{2n+1}{2} - \dfrac{2}{2}$

$\Gamma\!\left(\dfrac{2n+1}{2}\right) = \dfrac{(2n-1)}{2}\ \Gamma\!\left(\dfrac{2n-1}{2}\right) \qquad z = \dfrac{2n-1}{2}$

$\dfrac{2n-1}{2} = z+1 \qquad z = \dfrac{2n-1}{2} - \dfrac{2}{2} = \dfrac{2n-3}{2}$

$\Gamma\!\left(2\tfrac{n+1}{2}\right) = \left(\dfrac{2n-1}{2}\right)\left(\dfrac{2n-3}{2}\right)\ \Gamma\!\left(\dfrac{2n-3}{2}\right)\ldots$

[Page mark: circled "2" at top right corner, in blue/black ink]

--- 
### [n13pp · page-03]

[Page number circled: ③]

Expanding further we get that the
last term will have $\frac{2n-(2n-1)}{2} = \frac{1}{2}$

$$\Gamma\left(n+\tfrac{1}{2}\right) = \frac{1 \cdot 3 \cdot \ldots \cdot (2n-1)}{2^n}\ \Gamma\left(\tfrac{1}{2}\right)$$

$$= \frac{(2n)!}{2^{2n}}\ \sqrt{\pi}$$

---

[Horizontal line across the page; rest of page blank]
