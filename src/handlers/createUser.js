const { v4: uuidv4 } = require("uuid");
const AWS = require("aws-sdk");

const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body);

        if (!body.email) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: "Email is required" })
            };
        }

        const user = {
            user_id: uuidv4(),
            email: body.email,
            created_at: new Date().toISOString()
        };

        await dynamo.put({
            TableName: "Users",
            Item: user
        }).promise();

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "User created successfully",
                user
            })
        };

    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Error creating user",
                error: error.message
            })
        };
    }
};
