# AURE Backend — Getting Started

This is the Django backend for AURE. Follow these steps in order, in your
VS Code terminal, from inside this `aure_backend` folder.

## 1. Install Python packages

```
pip install -r requirements.txt
```

(If that fails, try `pip3` instead of `pip`.)

## 2. Install PostgreSQL

If you don't already have PostgreSQL installed on your computer:
- Mac: `brew install postgresql`
- Windows: download the installer from postgresql.org
- Then create a database: open a terminal and run `createdb aure_db`

## 3. Set up your .env file

Copy `.env.example` to a new file called `.env`, then open `.env` and fill
in your real PostgreSQL username/password. This `.env` file is already
listed in `.gitignore`, so it will never get uploaded to GitHub.

## 4. Create the database tables

```
python manage.py makemigrations
python manage.py migrate
```

## 5. Create an admin account (so you can view/edit data easily)

```
python manage.py createsuperuser
```

It will ask for an email, username, and password.

## 6. Run the server

```
python manage.py runserver
```

Your API is now running at http://localhost:8000/
The admin panel (a visual way to see your data) is at http://localhost:8000/admin/

## What's included so far

| Feature (from the spec)         | Status                                      |
|----------------------------------|----------------------------------------------|
| Signup / Login (email+password)  | Done — /api/auth/signup/, /api/auth/login/   |
| Forgot password                  | Done — /api/auth/forgot-password/            |
| Google sign-in                   | Endpoint exists, not yet connected to Google |
| Account view/update              | Done — /api/account/                         |
| Change password                  | Done — /api/account/change-password/         |
| Product listing / detail         | Done — /api/products/                        |
| Cart (add/update/remove)         | Done — /api/cart/                            |
| Checkout (cart -> order)         | Done — /api/checkout/                        |
| Payment (Paystack)               | Endpoint exists, not yet connected to Paystack|
| Order history with status        | Done — /api/orders/                          |

## What's NOT built yet (on purpose — needs your input first)

- Real Google login (needs a Google Client ID from Google Cloud Console)
- Real Paystack payment (needs a Paystack secret key from your Paystack account)
- Sending real emails for password reset (currently just prints to the terminal)
- The React frontend itself — this is backend only, as you asked
