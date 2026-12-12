# ShambaConnect M-Pesa - Fresh Farm Produce from Eldoret
import requests
import base64
from datetime import datetime
import os

TOKEN_URL = "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"
STK_URL = "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"

def get_token():
    key = os.environ.get("MPESA_CONSUMER_KEY")
    secret = os.environ.get("MPESA_CONSUMER_SECRET")
    auth = base64.b64encode(f"{key}:{secret}".encode()).decode()
    headers = {"Authorization": f"Basic {auth}"}
    res = requests.get(TOKEN_URL, headers=headers)
    return res.json().get("access_token")

def stk_push(phone, amount):
    token = get_token()
    shortcode = os.environ.get("MPESA_SHORTCODE", "174379")
    passkey = os.environ.get("MPESA_PASSKEY")
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    password = base64.b64encode(f"{shortcode}{passkey}{timestamp}".encode()).decode()

    if phone.startswith("0"):
        phone = "254" + phone[1:]
    if phone.startswith("+"):
        phone = phone[1:]

    payload = {
        "BusinessShortCode": shortcode,
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": int(amount),
        "PartyA": phone,
        "PartyB": shortcode,
        "PhoneNumber": phone,
        "CallBackURL": os.environ.get("MPESA_CALLBACK_URL", "https://mydomain.com/api/mpesa/callback/"),
        "AccountReference": "ShambaConnect",
        "TransactionDesc": "Fresh Farm Produce"
    }
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    res = requests.post(STK_URL, json=payload, headers=headers)
    return res.json()