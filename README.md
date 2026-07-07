# AWS Serverless Feedback App

A professional cloud-ready feedback application built using HTML, CSS, JavaScript and AWS serverless services.

## Project Overview

This project allows users to submit feedback through a responsive frontend. The app works locally using browser Local Storage and is designed to connect to AWS API Gateway, Lambda and DynamoDB.

## Features

- Responsive frontend design
- Feedback submission form
- Form validation
- Local Storage support
- AWS Lambda backend code
- DynamoDB-ready data structure
- API Gateway-ready frontend
- GitHub portfolio-ready documentation

## Technologies Used

- HTML5
- CSS3
- JavaScript
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- Local Storage

## Project Levels

### Level 1
- Created responsive frontend
- Added navigation and hero section
- Built project overview cards

### Level 2
- Added feedback form
- Added validation
- Added user status messages

### Level 3
- Added Local Storage support
- Displayed submitted feedback
- Prepared frontend for API connection

### Level 4
- Added AWS Lambda backend code
- Prepared DynamoDB integration
- Added API response handling

### Level 5
- Prepared project for GitHub
- Added README documentation
- Made project cloud-deployment ready

## AWS Setup Plan

1. Create a DynamoDB table called `FeedbackTable`
2. Set the primary key as `id`
3. Create an AWS Lambda function
4. Paste the `lambda.js` code into Lambda
5. Give Lambda permission to write to DynamoDB
6. Create an API Gateway POST endpoint
7. Connect API Gateway to Lambda
8. Copy the API Gateway URL
9. Paste the URL into `script.js` as `API_URL`

Example:

```javascript
const API_URL = "https://your-api-url.amazonaws.com/feedback";