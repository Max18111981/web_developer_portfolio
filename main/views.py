from django.shortcuts import render, get_object_or_404
from .models import Service


def get_services_context():
    return {'services_menu': Service.objects.filter(is_active=True)}


def home(request):
    context = get_services_context()
    context.update({
        'is_home_page': True,
        'services': Service.objects.filter(is_active=True)[:6]
    })
    return render(request, 'home.html', context)


def services(request):
    context = get_services_context()
    context.update({
        'is_home_page': False,
        'services': Service.objects.filter(is_active=True)
    })
    return render(request, 'services.html', context)


def service_detail(request, slug):
    context = get_services_context()
    service = get_object_or_404(Service, slug=slug, is_active=True)
    context.update({
        'is_home_page': False,
        'service': service
    })
    return render(request, 'service_detail.html', context)


def about(request):
    context = get_services_context()
    context.update({
        'is_home_page': False
    })
    return render(request, 'about.html', context)


def contacts(request):
    context = get_services_context()
    context.update({
        'is_home_page': False
    })
    return render(request, 'contacts.html', context)