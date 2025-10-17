def predict_comfort_score(temp, humidity, wind):
    score = 100 - abs(temp - 25) * 2 - abs(humidity - 50) * 0.5 - wind * 1.5
    return round(max(0, min(score, 100)), 2)
