from webapp.views import index
from django.urls.conf import path

urlpatterns = [
    path('index/', index),
]