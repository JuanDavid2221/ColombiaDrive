# -*- coding: utf-8 -*-

"""
Django settings for prueba project.
"""

from pathlib import Path

# =======================
# BASE DIR
# =======================
BASE_DIR = Path(__file__).resolve().parent.parent


# =======================
# SECURITY
# =======================
SECRET_KEY = 'django-insecure-)ap4(=3gqlblofnghz87vpjh#h$9zxfx*n$dy45^xig6@3i_-e'
DEBUG = True
ALLOWED_HOSTS = []


# =======================
# INSTALLED APPS
# =======================
INSTALLED_APPS = [
    # Django
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'django.contrib.sites',

    # Third party
    'rest_framework',
    'rest_framework.authtoken',
    'corsheaders',

    # Allauth
    'allauth',
    'allauth.account',
    'allauth.socialaccount',
    'allauth.socialaccount.providers.google',

    # Dj Rest Auth
    'dj_rest_auth',
    'dj_rest_auth.registration',

    # Local apps
    'core',
]

SITE_ID = 1


# =======================
# MIDDLEWARE
# =======================
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',

    # Allauth
    'allauth.account.middleware.AccountMiddleware',
]


# =======================
# CORS
# =======================
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]


# =======================
# URLS / TEMPLATES
# =======================
ROOT_URLCONF = 'prueba.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',  # 🔴 obligatorio para allauth
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'prueba.wsgi.application'


# =======================
# DATABASE (MariaDB / MySQL)
# =======================
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'apis_db',
        'USER': 'django_user',
        'PASSWORD': 'django123',
        'HOST': '127.0.0.1',
        'PORT': '5432',
    }
}





# =======================
# PASSWORD VALIDATORS
# =======================
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]


# =======================
# INTERNATIONALIZATION
# =======================
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True


# =======================
# STATIC FILES
# =======================
STATIC_URL = 'static/'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# =======================
# AUTHENTICATION BACKENDS
# =======================
AUTHENTICATION_BACKENDS = [
    'django.contrib.auth.backends.ModelBackend',
    'allauth.account.auth_backends.AuthenticationBackend',
]


# =======================
# ALLAUTH (SIN WARNINGS)
# =======================
ACCOUNT_LOGIN_METHOD = 'username_email'  # 🔹 agregado para evitar problemas
ACCOUNT_LOGIN_METHODS = {'username', 'email'}
ACCOUNT_SIGNUP_FIELDS = ['email*', 'username*', 'password1*', 'password2*']
ACCOUNT_EMAIL_VERIFICATION = 'none'
ACCOUNT_LOGOUT_ON_GET = True
SOCIALACCOUNT_LOGIN_ON_GET = True
SOCIALACCOUNT_AUTO_SIGNUP = True



# =======================
# GOOGLE PROVIDER
# =======================
SOCIALACCOUNT_PROVIDERS = {
    'google': {
        'SCOPE': [
            'profile',
            'email',
        ],
        'AUTH_PARAMS': {
            'access_type': 'online',
        },
    }
}


# =======================
# DJ REST AUTH
# =======================
REST_USE_JWT = False

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ],
}


# =======================
# LOGIN / LOGOUT
# =======================
# Redirige al frontend de React
LOGIN_REDIRECT_URL = 'http://localhost:5173/home'
LOGOUT_REDIRECT_URL = 'http://localhost:5173/home'

