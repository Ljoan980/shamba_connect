#!/bin/bash
python manage.py migrate
gunicorn --bind 0.0.0.0:$PORT shamba_backend.wsgi:application
