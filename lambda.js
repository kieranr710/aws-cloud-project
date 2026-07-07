const AWS = require("aws-sdk");
const dynamoDB = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    const feedback = {
      id: body.id || Date.now().toString(),
      name: body.name,
      email: body.email,
      message: body.message,
      createdAt: body.createdAt || new Date().toISOString()
    };

    const params = {
      TableName: "FeedbackTable",
      Item: feedback
    };

    await dynamoDB.put(params).promise();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST,OPTIONS"
      },
      body: JSON.stringify({
        message: "Feedback saved successfully",
        feedback
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        message: "Error saving feedback",
        error: error.message
      })
    };
  }
};