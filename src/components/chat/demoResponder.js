// Demo-only responder: replace this function with an API call when ECONOVA is connected to a model.
export function getDemoResponse(message) {
  const text = message.toLowerCase()
  if (/skill|tool|sql|python|power bi|tableau|look(er)?/.test(text)) return 'Mpho works with SQL (PostgreSQL and MySQL), Python, Pandas, NumPy, R, Power BI, Tableau, Looker Studio, Stata, EViews and advanced Excel. This is a prepared demo response; no AI model is connected.'
  if (/education|degree|study|university|research/.test(text)) return 'Mpho holds a BCom Honours in Economics (2023) from the University of Johannesburg. Her research examined international trade and economic growth in Sub-Saharan African countries using econometric analysis. She also earned a BCom in Economics from the University of Limpopo (2022). This is a prepared demo response; no AI model is connected.'
  if (/experience|work|circana|sun king|advance|career/.test(text)) return 'Mpho is a Senior Data Operation Analyst at Circana, where she is part of the Item Coding team. Previously, she worked at Sun King, Advance On Point Solutions and the Public & Environmental Economics Research Centre. This is a prepared demo response; no AI model is connected.'
  if (/econom|interest|analytics|about|who/.test(text)) return 'Mpho is a Data Analyst whose interests include data analytics, economics, quantitative research, machine learning, predictive modelling and economic forecasting. This is a prepared demo response; no AI model is connected.'
  return 'Thanks for your question. ECONOVA is running in demo mode, so it cannot generate a new answer yet. Try asking about Mpho’s skills, education, experience or economics interests. No AI model is connected.'
}
