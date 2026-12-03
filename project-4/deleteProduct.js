import { docClient, DeleteCommand, createResponse } from '/opt/utils.mjs'; // Import from Layer

const tableName = process.env.tableName || "ProductInventory";

export const deleteProduct = async (event) => {
    const { pathParameters } = event;
    const productId = pathParameters?.id;
    if (!productId)
        return createResponse(400, { error: "Missing productId" });

    try {
        const command = new DeleteCommand({
            TableName: tableName,
            Key: {
                productId,
            },
            ReturnValues: "ALL_OLD", // returns deleted value as response
            ConditionExpression: "attribute_exists(productId)", // ensures the item exists before deleting
        });

        const response = await docClient.send(command);
        return createResponse(200, { message: "Product Deleted Successfully!", response });
    }
    catch (err) {
        if (err.message === "The conditional request failed")
            return createResponse(404, { error: "Product does not exists!" });
        return createResponse(500, {
            error: "Internal Server Error!",
            message: err.message,
        });
    }
}