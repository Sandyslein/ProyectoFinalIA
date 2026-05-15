import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const { addNotification } = useNotification();

  const fetchDocuments = async () => {
    try {
      const { data } = await api.get('/documents/');
      setDocuments(data);
    } catch {}
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const onDrop = useCallback(async (acceptedFiles) => {
    setUploading(true);
    const total = acceptedFiles.length;
    try {
      for (let i = 0; i < total; i++) {
        const file = acceptedFiles[i];
        setUploadProgress(`Subiendo ${file.name} (${i + 1}/${total})...`);
        const form = new FormData();
        form.append('file', file);
        await api.post('/documents/upload', form, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }
      await fetchDocuments();
      addNotification(`${total} archivo(s) subido(s) correctamente`, 'success');
    } catch (err) {
      addNotification(err.response?.data?.detail || 'Error al subir archivo', 'error');
    } finally {
      setUploading(false);
      setUploadProgress('');
    }
  }, [addNotification]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
  });

  const deleteDoc = async (id, filename) => {
    try {
      await api.delete(`/documents/${id}`);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      addNotification(`"${filename}" eliminado`, 'success');
    } catch (err) {
      addNotification('Error al eliminar documento', 'error');
    }
  };

  const getDocIcon = (type) => {
    switch (type) {
      case 'pdf': return 'picture_as_pdf';
      case 'docx': return 'description';
      default: return 'article';
    }
  };

  const getDocColor = (type) => {
    switch (type) {
      case 'pdf': return '#dc2626';
      case 'docx': return '#2563eb';
      default: return 'var(--text)';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Desconocido';
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="docs-page">
      <div className="docs-header">
        <div>
          <h2>Gestión de Documentos</h2>
          <p>Administra y vectoriza tus fuentes académicas para el análisis por IA.</p>
        </div>
        {documents.length > 0 && (
          <button className="docs-upload-btn" onClick={() => document.getElementById('file-input-trigger')?.click()}>
            <span className="material-symbols-outlined">upload_file</span>
            Subir Documento
          </button>
        )}
      </div>

      <div
        {...getRootProps()}
        className={`docs-dropzone ${isDragActive ? 'active' : ''} ${uploading ? 'uploading' : ''}`}
      >
        <input {...getInputProps()} id="file-input-trigger" />
        {uploading ? (
          <>
            <div className="docs-dropzone-icon">
              <span className="material-symbols-outlined">cloud_upload</span>
            </div>
            <p className="docs-dropzone-title">{uploadProgress || 'Subiendo archivos...'}</p>
          </>
        ) : (
          <>
            <div className="docs-dropzone-icon">
              <span className="material-symbols-outlined">cloud_upload</span>
            </div>
            <h3>Arrastra y suelta tus archivos aquí</h3>
            <p>Formatos compatibles: PDF, DOCX, TXT. Tamaño máximo de 25MB por archivo.</p>
            <button className="docs-select-btn">
              Seleccionar archivos
            </button>
          </>
        )}
      </div>

      {documents.length === 0 ? (
        <div className="docs-empty">
          <h4>No hay documentos cargados aún</h4>
          <p>Comienza subiendo tu primer archivo para que nuestra IA pueda empezar a analizar la información por ti.</p>
          <button className="docs-empty-btn" onClick={() => document.getElementById('file-input-trigger')?.click()}>
            <span className="material-symbols-outlined">add_circle</span>
            Cargar mi primer documento
          </button>
        </div>
      ) : (
        <div className="docs-table-container">
          <div className="docs-table-header">
            <h4>Repositorio de Biblioteca</h4>
            <span className="docs-table-count">Total: {documents.length} Docs</span>
          </div>
          <div className="docs-table-wrapper">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th className="text-center">Tipo</th>
                  <th>Fecha de carga</th>
                  <th className="text-center">Estado</th>
                  <th className="text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="docs-td-name">
                        <span className="material-symbols-outlined" style={{ color: getDocColor(doc.file_type) }}>
                          {getDocIcon(doc.file_type)}
                        </span>
                        <span className="docs-td-filename">{doc.filename}</span>
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="docs-type-badge">{doc.file_type.toUpperCase()}</span>
                    </td>
                    <td>
                      <span className="docs-date">{formatDate(doc.created_at)}</span>
                    </td>
                    <td className="text-center">
                      <span className="docs-status docs-status-ok">
                        <span className="docs-status-dot" />
                        Vectorizado
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="docs-actions">
                        <button className="docs-action-btn" title="Ver detalles">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                        <button className="docs-action-btn" title="Reprocesar">
                          <span className="material-symbols-outlined">refresh</span>
                        </button>
                        <button
                          className="docs-action-btn docs-action-delete"
                          title="Eliminar"
                          onClick={() => deleteDoc(doc.id, doc.filename)}
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
