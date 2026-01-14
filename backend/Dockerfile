# BASIS: Lightweight Python Image für Schnelligkeit
FROM python:3.10-slim as base

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    curl \
    && rm -rf /var/lib/apt/lists/*

RUN useradd -m -s /bin/bash -u 1000 liza_exec

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN chown -R liza_exec:liza_exec /app
RUN mkdir -p /app/logs && chown -R liza_exec:liza_exec /app/logs

USER liza_exec

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--log-level", "warning"]
