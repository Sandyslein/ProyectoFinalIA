"""
Script para generar datos de prueba para el Asistente Académico IA.
Crea documentos TXT de ejemplo con contenido de Ciencia de Datos.
"""

import os

SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "..", "uploads")

SAMPLE_DOCS = {
    "machine_learning_intro.txt": """\
Machine Learning: Introducción
==============================

Machine Learning es una rama de la inteligencia artificial que permite a los sistemas
aprender y mejorar a partir de la experiencia sin ser programados explícitamente.

Tipos de Machine Learning:
1. Aprendizaje Supervisado: El modelo se entrena con datos etiquetados.
   Ejemplos: Regresión Lineal, SVM, Random Forest, Redes Neuronales.

2. Aprendizaje No Supervisado: El modelo encuentra patrones en datos no etiquetados.
   Ejemplos: K-Means, DBSCAN, PCA, Autoencoders.

3. Aprendizaje por Refuerzo: El agente aprende mediante prueba y error.
   Ejemplo: Q-Learning, Deep Q-Networks.

Pipeline típico de ML:
1. Recolección de datos
2. Limpieza y preprocesamiento
3. Selección de características
4. Entrenamiento del modelo
5. Evaluación del modelo
6. Despliegue en producción

Métricas de evaluación comunes:
- Precisión (Accuracy)
- Matriz de confusión
- F1-Score
- ROC-AUC
- Error cuadrático medio (MSE)

El sobreajuste (overfitting) ocurre cuando el modelo se ajusta demasiado a los datos
de entrenamiento y no generaliza bien con datos nuevos. Para evitarlo se usan técnicas
como regularización, validación cruzada y early stopping.
""",
    "deep_learning_basics.txt": """\
Deep Learning: Fundamentos
=========================

El Deep Learning es un subcampo del Machine Learning que utiliza redes neuronales
artificiales con múltiples capas (profundas) para aprender representaciones de datos.

Arquitecturas principales:
1. CNN (Convolutional Neural Networks): Ideales para procesamiento de imágenes.
   Usan capas convolucionales para extraer características espaciales.

2. RNN (Recurrent Neural Networks): Diseñadas para datos secuenciales como texto o series temporales.
   Mantienen un estado oculto que captura información de pasos anteriores.

3. Transformers: Arquitectura basada en mecanismos de atención.
   Base de modelos como BERT, GPT, T5. Permiten procesar secuencias en paralelo.

4. GANs (Generative Adversarial Networks): Dos redes compiten entre sí.
   Un generador crea datos falsos y un discriminador intenta detectarlos.

Funciones de activación comunes:
- ReLU: f(x) = max(0, x)
- Sigmoid: f(x) = 1 / (1 + e^(-x))
- Tanh: f(x) = (e^x - e^(-x)) / (e^x + e^(-x))
- Softmax: used for multi-class classification

El entrenamiento de redes profundas requiere:
- GPU para aceleración
- Grandes volúmenes de datos
- Técnicas de regularización (Dropout, Batch Normalization)
- Optimizadores como Adam, SGD con momentum
""",
    "data_science_process.txt": """\
Proceso de Ciencia de Datos
==========================

El proceso de ciencia de datos (CRISP-DM) consta de las siguientes fases:

1. Comprensión del negocio:
   - Definir objetivos del proyecto
   - Identificar preguntas clave
   - Establecer criterios de éxito

2. Comprensión de los datos:
   - Recolectar datos iniciales
   - Describir y explorar los datos
   - Verificar calidad de datos

3. Preparación de los datos:
   - Limpieza (valores nulos, outliers)
   - Transformación (normalización, codificación)
   - Reducción de dimensionalidad
   - División train/test/validation

4. Modelado:
   - Selección de algoritmos
   - Ingeniería de características
   - Entrenamiento y ajuste de hiperparámetros
   - Validación cruzada

5. Evaluación:
   - Evaluar modelos con métricas
   - Revisar resultados con stakeholders
   - Determinar si cumple objetivos

6. Despliegue:
   - Implementar modelo en producción
   - Monitorear rendimiento
   - Mantener y actualizar

Herramientas populares:
- Python: pandas, numpy, scikit-learn, tensorflow, pytorch
- R: tidyverse, caret, ggplot2
- Visualización: matplotlib, seaborn, plotly
- Big Data: Spark, Dask, Hadoop
""",
}


def generate_sample_data():
    os.makedirs(SAMPLE_DIR, exist_ok=True)

    for filename, content in SAMPLE_DOCS.items():
        filepath = os.path.join(SAMPLE_DIR, filename)
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"  [OK] {filename} ({len(content)} bytes)")

    print(f"\nSe generaron {len(SAMPLE_DOCS)} documentos de prueba en: {SAMPLE_DIR}")
    print("\nAhora puedes:")
    print("  1. Iniciar el backend: cd backend && uvicorn app.main:app --reload")
    print("  2. Registrar un usuario: curl -X POST ... /auth/register")
    print("  3. Subir los documentos desde la interfaz web")
    print("  4. Preguntar en el chat: '¿Qué es Machine Learning?'")


if __name__ == "__main__":
    generate_sample_data()
