#!/bin/bash
python manage.py makemigrations
python manage.py migrate
python manage.py shell -c "from django.contrib.auth import get_user_model; U=get_user_model(); U.objects.filter(username='admin').exists() or U.objects.create_superuser('admin','admin@shamba.com','admin123')"
gunicorn --bind 0.0.0.0:$PORT shamba_backend.wsgi:application
