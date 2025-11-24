const fs = require("fs");
const YAML = require("yaml");
const { execSync } = require("child_process");

function runFlow(flowPath, description) {
    console.log(`Running flow: ${description}`);
    try {
        execSync(`maestro test "${flowPath}"`, { stdio: "inherit" });
    } catch (error) {
        console.error(`Flow failed: ${description}`);
        process.exit(1);
    }
}

function main() {
    const basePath = "./flows";

    runFlow(`${basePath}/Auth/sign_in_flow.yaml`, "Sign In");
    runFlow(`${basePath}/Item_Actions/search_item_flow.yaml`, "Search Item");
    // runFlow(`${basePath}/Item_Actions/add_to_cart_flow.yaml`, "Add to Cart");
    runFlow(`${basePath}/Auth/sign_out_flow.yaml`, "Sign Out");

    console.log("\nAll flows completed successfully!");
}

main();
