"""
crear_dos_atomos.py
===================

Crea pickles/dos_atomos.pickle: la molecula de HIDROGENO (H2) en 1D,
guardada EN FORMATO LISTA, igual que el Vsoft.pickle del profesor.

LA FISICA
---------
Cada proton atrae al electron con un pozo soft-Coulomb (la misma formula
del Vsoft del profesor, con Z=1 y a=1). Hay dos protones separados R,
colocados en el CENTRO de la caja:

    V(x) = -1/sqrt((x - xc + R/2)^2 + 1) - 1/sqrt((x - xc - R/2)^2 + 1)

con xc = L/2 el centro de la caja. La FORMA depende de R:
  * R chica  (1.4 Bohr = 0.74 A, el enlace real del H2):
    los dos pozos se FUNDEN en uno solo -> enlace ya formado.
  * R grande (p.ej. 4 Bohr): dos parabolas pegadas con barrera central.

EL FORMATO DEL ARCHIVO (Formato B, como Vsoft.pickle)
-----------------------------------------------------
Una LISTA de dos elementos:   [h, V]
    elemento 0 : el espaciamiento h de la malla
    elemento 1 : array con los N valores del potencial
No hay 'L' (el lector la deduce: L = N * h) y no hay 'x_min': por
convencion la malla EMPIEZA EN 0, por eso el pozo se construye en el
centro de la caja (el Vsoft del profesor hacia lo mismo: su atomo
estaba en x = 1000 de una caja 0...2000 Bohr).
Las unidades NO viajan en el archivo: esta en UNIDADES ATOMICAS
(Bohr, Hartree), asi que se carga con unit_x='Bohr', unit_v='Hartree'.

Run:   python crear_dos_atomos.py
"""

import os
import pickle

import numpy as np

# --- parametros del modelo (cambia R y vuelve a correr para explorar) ---
R = 1.4        # distancia entre protones (Bohr)
#              ^ 1.4 Bohr = 0.74 A = longitud de enlace EXPERIMENTAL del H2.
#                Pone R = 4.0 si queres ver las "dos parabolas pegadas".
Z = 1.0        # carga de cada proton (hidrogeno)
A = 1.0        # suavizado soft-Coulomb (el mismo 'a' del Vsoft)

# --- la malla: N puntos equiespaciados de espaciamiento h, desde x = 0 ---
H = 0.05          # espaciamiento en Bohr (el mismo del Vsoft.pickle)
N = 5000          # numero de puntos (lo que pidio el profesor)
L = N * H         # longitud de la caja (el lector la deduce de N y h)
XC = L / 2        # centro de la caja: aca va la molecula (x = 125 Bohr)

x = H * np.arange(N)    # 0.00, 0.05, 0.10, ..., 249.95

# --- el potencial: dos pozos soft-Coulomb centrados en xc +/- R/2 ---
# (numpy evalua la formula para TODO el array x de una sola vez)
v = -Z / np.sqrt((x - (XC - R / 2)) ** 2 + A ** 2) \
    - Z / np.sqrt((x - (XC + R / 2)) ** 2 + A ** 2)

# --- diagnostico: quedo pozo doble (dos parabolas) o pozo unico? ---
v_centro = v[N // 2]                   # potencial en el punto medio (x = XC)
v_min = v.min()                        # valor del minimo
if v_centro > v_min + 1e-9:            # el centro esta por encima del minimo
    forma = ('pozo DOBLE (dos parabolas pegadas): barrera central de '
             f'{(v_centro - v_min) * 27.2114:.2f} eV sobre los minimos')
else:                                  # el minimo esta EN el centro
    forma = 'pozo UNICO: los dos pozos se fundieron (enlace formado)'

# --- guardar EN FORMATO LISTA, igual que el Vsoft del profesor ---
data = [H, v]                          # <- la lista [h, V]

os.makedirs('pickles', exist_ok=True)
with open('pickles/dos_atomos.pickle', 'wb') as f:   # 'wb' = write binary
    pickle.dump(data, f)                             # lista -> archivo

# --- resumen para comprobar a simple vista ---
print(f'Creado pickles/dos_atomos.pickle  (R = {R} Bohr = {R * 0.529177:.2f} A)')
print(f'  formato: lista [h, V]  (igual que Vsoft.pickle)')
print(f'  N = {N} puntos   h = {H} Bohr   caja = 0 a {L} Bohr')
print(f'  protones en x = {XC - R / 2} y x = {XC + R / 2} Bohr;  fondo = {v_min:.4f} Ha')
print(f'  forma del pozo: {forma}')
