import { docClient, PutCommand, createResponse } from '/opt/utils.mjs'; // Import from Layer

const tableName = process.env.tableName || "ProductInventory";

export const addProduct = async (event) => {
    const { body } = event;
    const { productId, name, price, available } = JSON.parse(body || "{}");

    console.log("valuies", productId, name, price, available);

    if (!productId || !name || !price || available === undefined) {
        return createResponse(409, { error: "Missing required attributes for the item: productId, name, price, or available." });
    }

    const command = new PutCommand({
        TableName: tableName,
        Item: {
            productId,
            name,
            price,
            available
        },
        ConditionExpression: "attribute_not_exists(productId)",
    });

    try {
        const response = await docClient.send(command);
        return createResponse(201, { message: "Product Created Successfully!", response });
    }
    catch (err) {
        if (err.message === "The conditional request failed")
            return createResponse(409, { error: "Product is already exists!" });
        else
            return createResponse(500, {
                error: "Internal Server Error!",
                message: err.message,
            });
    }

}