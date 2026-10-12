from django.urls import path
from . import views

urlpatterns = [
    path('payments/initialize/', views.InitializePaymentView.as_view(), name='initialize_payment'),
    path('payments/verify/<str:reference>/', views.VerifyPaymentView.as_view(), name='verify_payment'),
]