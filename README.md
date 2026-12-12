# Shamba Connect

Shamba Connect lists fresh produce from farmers across Kenya. Buyers browse crops priced in Kenyan shillings (KSh), and farmers post what is ready on the shamba.

The backend is Django with Django REST Framework and MySQL. The frontend is React, created with Vite.

Sample crops load on migrate: **Maize**, **Potatoes**, **Cabbage**, **Tomatoes**, and **Onions** from farms across Kenya.Payments are via M-Pesa - buyers pay with M-Pesa, so farmers get paid fast and safely.
## Payments

Checkout uses M-Pesa (STK Push). The buyer enters their M-Pesa number and confirms on their phone.




## How to run

### Backend
From the `backend` folder:
```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
npm install
npm run dev

copyright 2026 LeilaJ

