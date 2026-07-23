import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt


def add(request):
    if request.method != "GET":
        return JsonResponse({'error': 'Method Not Allowed'}, status=405)
    try:
        a = float(request.GET['A'])
        b = float(request.GET['B'])
        return JsonResponse({"answer": a + b})
    except (ValueError, KeyError, TypeError):
        return JsonResponse({"error": "Invalid data"}, status=400)


def subtract(request):
    if request.method != "GET":
        return JsonResponse({'error': 'Method Not Allowed'}, status=405)
    try:
        a = float(request.GET['A'])
        b = float(request.GET['B'])
        return JsonResponse({"answer": a - b})
    except (ValueError, KeyError, TypeError):
        return JsonResponse({"error": "Invalid data"}, status=400)


def multiply(request):
    if request.method != "GET":
        return JsonResponse({'error': 'Method Not Allowed'}, status=405)
    try:
        a = float(request.GET['A'])
        b = float(request.GET['B'])
        return JsonResponse({"answer": a * b})
    except (ValueError, KeyError, TypeError):
        return JsonResponse({"error": "Invalid data"}, status=400)


def divide(request):
    if request.method != "GET":
        return JsonResponse({'error': 'Method Not Allowed'}, status=405)
    try:
        a = float(request.GET['A'])
        b = float(request.GET['B'])
        if b == 0:
            raise ZeroDivisionError
        return JsonResponse({"answer": a / b})
    except (ValueError, KeyError, TypeError):
        return JsonResponse({"error": "Invalid data"}, status=400)