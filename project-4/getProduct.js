import { docClient, GetCommand, ScanCommand, createResponse } from '/opt/utils.mjs';


const tableName = process.env.tableName || "ProductInventory";


export const getProduct = async (event) => {
    const { pathParameters } = event;
    const { id } = pathParameters || {};


    try {
        let command;
        let isSingleItem = false;


        if (id) {
            isSingleItem = true;
            command = new GetCommand({
                TableName: tableName,
                Key: {
                    productIdId: id,
                },
            });
        } else {
            command = new ScanCommand({
                TableName: tableName,
            });
        }


        const response = await docClient.send(command);


        // 🔑 Map productId → id for frontend compatibility
        if (isSingleItem) {
            if (!response.Item) {
                return createResponse(404, { error: "Product is not found" });
            }


            const item = response.Item;
            return createResponse(200, {
                id: item.productId,
                name: item.name,
                price: item.price,
                available: item.available,
            });
        }


        const items = (response.Items || []).map(item => ({
            id: item.productId,
            name: item.name,
            price: item.price,
            available: item.available,
        }));


        return createResponse(200, items);


    } catch (err) {
        console.error("Error fetching data from DynamoDB:", err);
        return createResponse(500, { error: err.message });
    }
};