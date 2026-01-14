@extends('adminui-installer.layout')

@section('content')
<div class="container py-4">
    <h2 class="mb-4">SEO/SEA Dashboard</h2>
    <div class="row">
        <div class="col-md-6">
            <h4>Klassische SEO Optimierung</h4>
            <ul class="list-group mb-3">
                <li class="list-group-item">Keywords: <span id="classic-keywords">123</span></li>
                <li class="list-group-item">Ranking-Verbesserungen: <span id="classic-ranking">+12%</span></li>
                <li class="list-group-item">Traffic: <span id="classic-traffic">5.430</span></li>
                <li class="list-group-item">Backlinks: <span id="classic-backlinks">320</span></li>
            </ul>
            <canvas id="classicChart" height="180"></canvas>
        </div>
        <div class="col-md-6">
            <h4>KI-Optimierte SEO/SEA</h4>
            <ul class="list-group mb-3">
                <li class="list-group-item">KI-Keywords: <span id="ai-keywords">210</span></li>
                <li class="list-group-item">KI-Trends: <span id="ai-trends">7</span></li>
                <li class="list-group-item">Optimierungspotenzial: <span id="ai-potential">+18%</span></li>
                <li class="list-group-item">Automatisierte Kampagnen: <span id="ai-campaigns">3</span></li>
            </ul>
            <canvas id="aiChart" height="180"></canvas>
        </div>
    </div>
    <div class="row mt-4">
        <div class="col-12">
            <h5>Live-Analyse &amp; Trends</h5>
            <div id="live-trends" class="bg-light p-3 rounded">Trends werden in Echtzeit geladen...</div>
        </div>
    </div>
</div>

<!-- Beispielhafte Chart.js Integration -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    const classicCtx = document.getElementById('classicChart').getContext('2d');
    const aiCtx = document.getElementById('aiChart').getContext('2d');
    new Chart(classicCtx, {
        type: 'line',
        data: {
            labels: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
            datasets: [{
                label: 'Traffic',
                data: [500, 700, 800, 1200, 900, 1100, 1430],
                borderColor: 'blue',
                fill: false
            }]
        }
    });
    new Chart(aiCtx, {
        type: 'bar',
        data: {
            labels: ['Kampagne 1', 'Kampagne 2', 'Kampagne 3'],
            datasets: [{
                label: 'Optimierungspotenzial',
                data: [12, 18, 15],
                backgroundColor: 'green'
            }]
        }
    });
</script>
@endsection
