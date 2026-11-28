"""Detecta caras con YuNet (OpenCV). Uso: python caras.py modelo.onnx imagen1 [imagen2 ...] → JSON por stdout
(una lista de caras por imagen, de mayor a menor)."""
import json
import sys

import cv2

modelo = sys.argv[1]
todas = []
for imagen in sys.argv[2:]:
    img = cv2.imread(imagen)
    alto, ancho = img.shape[:2]
    det = cv2.FaceDetectorYN.create(modelo, "", (ancho, alto), 0.6, 0.3, 50)
    _, caras = det.detect(img)
    salida = []
    for c in caras if caras is not None else []:
        x, y, w, h = [int(round(float(v))) for v in c[:4]]
        # Puntos: ojos (0-3), nariz (4-5), comisuras de la boca (6-9).
        boca = int(round((float(c[11]) + float(c[13])) / 2))
        salida.append({"x": x, "y": y, "w": w, "h": h, "boca": boca, "confianza": round(float(c[-1]), 3)})
    salida.sort(key=lambda c: -c["w"] * c["h"])
    todas.append(salida)
print(json.dumps(todas))
