from .models import Service


def services_menu(request):
    return {
        'services_menu': Service.objects.filter(is_active=True)
    }