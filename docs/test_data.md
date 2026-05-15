# Datos de prueba para el Asistente Académico IA

Este directorio contiene datos de prueba y ejemplos para verificar el funcionamiento del sistema.

## Documentos de ejemplo

Para probar el sistema RAG, necesitas documentos académicos relacionados con Ciencia de Datos y Machine Learning.

### Opción 1: Descargar datasets de ejemplo

Puedes descargar papers académicos gratuitos de:
- https://arxiv.org/ (papers de ML/DL)
- https://www.kaggle.com/datasets

### Opción 2: Crear documento TXT de prueba

Crea un archivo `machine_learning_intro.txt` en la carpeta `uploads/` con contenido como:

```
Machine Learning es una rama de la inteligencia artificial que permite a los sistemas
aprender y mejorar a partir de la experiencia sin ser programados explícitamente.

Tipos de Machine Learning:
1. Aprendizaje Supervisado: El modelo se entrena con datos etiquetados.
   Ejemplos: Regresión Lineal, SVM, Random Forest, Redes Neuronales.
   
2. Aprendizaje No Supervisado: El modelo encuentra patrones en datos no etiquetados.
   Ejemplos: K-Means, DBSCAN, PCA, Autoencoders.
   
3. Aprendizaje por Refuerzo: El agente aprende mediante prueba y error.
   Ejemplo: Q-Learning, Deep Q-Networks.

El pipeline típico de ML incluye:
- Recolección de datos
- Limpieza y preprocesamiento
- Selección de características
- Entrenamiento del modelo
- Evaluación del modelo
- Despliegue en producción

Las métricas de evaluación más comunes son:
- Precisión (Accuracy)
- Matriz de confusión
- F1-Score
- ROC-AUC
- Error cuadrático medio (MSE)
```

### Opción 3: Usar el script de prueba

```bash
python test_data.py
```
