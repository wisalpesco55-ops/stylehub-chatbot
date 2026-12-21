/** StyleHub public demo receiver for a GitHub Pages frontend.
 * Create tabs named Leads, Orders and Handoffs in your spreadsheet.
 * Deploy as Web app: Execute as Me; Who has access: Anyone.
 * This endpoint is public. Use only demo/test data; do not collect sensitive data.
 */
function doPost(e) {
  try {
    var raw = (e && e.parameter && e.parameter.payload) || "{}";
    var data = JSON.parse(raw);
    var type = String(data.inquiry_type || "lead").toLowerCase();
    var sheetName = type === "order" ? "Orders" : (type === "human" ? "Handoffs" : "Leads");
    var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID"));
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) throw new Error("Missing sheet tab: " + sheetName);
    if (!data.name || !data.contact) throw new Error("Name and contact are required");
    var row = type === "order"
      ? [data.created_at || new Date().toISOString(), data.name, data.order_number || "", data.issue || "", data.contact]
      : type === "human"
      ? [data.created_at || new Date().toISOString(), data.name, data.contact, data.issue || "", "New"]
      : [data.created_at || new Date().toISOString(), data.name, data.contact, data.interest || "", data.consent || ""];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
