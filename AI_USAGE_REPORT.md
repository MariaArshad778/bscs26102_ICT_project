# AI Usage Report – ICT Project (Labs 13–15)

## Introduction

I used AI tools during Labs 13, 14 and 15 to assist with understanding concepts, developing the chatbot and web application, improving the frontend, and troubleshooting errors. I reviewed the suggestions and remained responsible for making changes, testing the project and following the lab instructions.

## Lab 13 – PDF Chatbot using RAG

**AI assistance:**

I used ChatGPT as an assistant to understand the concepts involved in building a Retrieval-Augmented Generation (RAG) chatbot. It helped explain frontend and backend development, APIs, text embeddings, vector databases, cosine similarity and the RAG workflow.

AI assistance was also useful for understanding the roles of Groq, Cloudflare and Pinecone and troubleshooting code and configuration issues while working with the Google Colab notebook.

**My contribution:**

I worked with the provided `PDF_Chatbot.ipynb` notebook in Google Colab. I set up the required service connections, uploaded the provided PDF, extracted its text, created chunks and generated embeddings using Cloudflare. I configured Pinecone to store and retrieve the vectors and used Groq to generate chatbot answers.

I wrote my own system prompt, created and compared three chunk configurations, tested the chatbot using the same question, and documented my results.


- Setup B: chunk size 500, overlap 50.


I also checked that API keys were removed from the notebook before sharing it.

## Lab 14 – FastAPI Backend

**AI assistance:**

I used ChatGPT to understand the FastAPI backend, explain the purpose of API routes and help identify errors in the application. AI assistance helped me understand how the frontend communicates with the backend through the `/chat` endpoint.

**My contribution:**

I worked with the provided project files, reviewed the backend structure and followed the lab instructions while making changes. I checked the code and worked on connecting the backend functionality with the frontend.

## Lab 15 – Frontend Development

**AI assistance:**

I used AntiGravity to improve the Study Assistant frontend. I asked it to organize the frontend into separate HTML, CSS and JavaScript files and improve the chat interface while preserving the existing backend connection.

It helped generate and modify:
- `public/index.html`
- `public/style.css`
- `public/script.js`

I also used ChatGPT to understand deployment errors and interpret Vercel runtime logs.

**My contribution:**

I provided the requirements and restrictions for the frontend changes, reviewed the generated files, checked the project structure and worked with Git and GitHub to push my changes.

## Troubleshooting and Learning

During deployment, the application returned an HTTP 500 error. I examined the Vercel runtime logs and identified a missing Python dependency, `requests`. I then checked the dependency configuration and worked on updating `pyproject.toml` so Vercel could install the required packages.

This process helped me understand the importance of reading error logs, managing project dependencies and checking deployment configurations.

## Conclusion

AI tools supported my learning and development throughout these labs. They helped me understand technical concepts, improve the chatbot and frontend, and troubleshoot errors. However, I was responsible for providing instructions, reviewing suggestions, making project decisions, working with the code and following the assignment requirements.