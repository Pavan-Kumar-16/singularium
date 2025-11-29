# backend/tasks/views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .scoring import compute_scores, detect_cycles




@api_view(['POST'])
def analyze_tasks(request):
    payload = request.data
    tasks = payload.get('tasks') or payload
    strategy = payload.get('strategy', 'smart')


    # validate basic structure: each task must have 'id' and 'title'
    for t in tasks:
        if 'id' not in t:
            return Response({'error': 'Each task must include an id field.'}, status=400)


    cycles = detect_cycles(tasks)
    if cycles:
        return Response({'error': 'circular_dependencies', 'cycles': cycles}, status=400)


    results = compute_scores(tasks, strategy=strategy)
    return Response({'tasks': results})

@api_view(['GET'])
def suggest_tasks(request):
    return()
