TOKEN="paste_your_actual_full_token_here_no_quotes_inside"

curl -X POST http://localhost:8000/api/budgets/ \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "test", "amount": 100}'