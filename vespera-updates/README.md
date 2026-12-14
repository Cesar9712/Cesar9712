# Véspera — canal estable de parches

Canal público de archivos, sin servidor de pago. Aplicación compatible: 0.7.0 (código Android 9), Godot 4.7.2.

El juego comprueba stable.json por HTTPS, verifica RSA-3072/SHA-256 con su clave pública incorporada y verifica tamaño, SHA-256, entradas y rutas del ZIP. Nunca publicar claves privadas, partidas, credenciales ni enlaces temporales. La descarga queda pendiente y se monta al siguiente arranque. La APK original continúa funcionando sin conexión.

Revisión 1: Elian incorpora el Anillo de la Aurora al comercio. El objeto tiene definición estable en la APK base, para conservar la compatibilidad del guardado si se vuelve al catálogo comercial anterior.

Los archivos bajo packs/ se identifican por hash y son inmutables. Para otra revisión, probar el cambio, usar tools/build_patch.py del proyecto actual con la clave de publicación que se conserva aparte y publicar el ZIP antes o junto al manifiesto firmado. Usar el SHA actual de main como lease; conservar el resto del repositorio. No volver a firmar con una clave diferente ni publicar por cumplir una cuota.

El código completo y las verificaciones de la entrega están en el proyecto VESPERA 0.7.0 de César; este directorio contiene solo el canal. Android físico y actualizaciones completas de APK requieren comprobaciones aparte.
