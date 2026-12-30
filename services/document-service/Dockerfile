FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY services/shared/engineering_service /app/engineering_service
COPY services/document-service/requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY services/document-service/app /app/app
ENV PYTHONPATH=/app UPLOAD_DIR=/var/lib/engineering-documents
RUN mkdir -p /var/lib/engineering-documents && chown -R 10001:10001 /var/lib/engineering-documents
VOLUME ["/var/lib/engineering-documents"]
EXPOSE 8000
USER 10001
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
