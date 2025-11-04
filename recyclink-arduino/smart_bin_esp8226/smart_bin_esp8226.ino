#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <ArduinoJson.h>
#include <SoftwareSerial.h>

// --- WiFi Credentials ---
#define WIFI_SSID "iQOO Z9 5G"
#define WIFI_PASS "12345679"

// --- NodeMCU <-> Arduino Connection ---
#define RX_PIN D2  // NodeMCU RX (connects to Arduino TX)
#define TX_PIN D1  // NodeMCU TX (connects to Arduino RX)

// --- Serial Connections ---
SoftwareSerial arduinoSerial(RX_PIN, TX_PIN); // RX, TX
ESP8266WebServer server(80);

// --- Latest Sensor Data ---
float latestTemp = 0.0;
float latestHum  = 0.0;
int latestGas1   = 0;
int latestGas2   = 0;

// --- WiFi Connection ---
void connectWiFi() {
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected! IP: " + WiFi.localIP().toString());
}

// --- /sensors endpoint ---
void handleSensors() {
  StaticJsonDocument<256> doc;
  doc["temperature"] = latestTemp;
  doc["humidity"]    = latestHum;
  doc["gas1"]        = latestGas1;
  doc["gas2"]        = latestGas2;

  String jsonResponse;
  serializeJson(doc, jsonResponse);
  server.send(200, "application/json", jsonResponse);
}

// --- /control?cmd=OPEN_REC ---
void handleControl() {
  if (server.hasArg("cmd")) {
    String cmd = server.arg("cmd");
    cmd.trim();

    // Send command to Arduino
    arduinoSerial.println(cmd);
    Serial.println("Sent to Arduino: " + cmd);

    server.send(200, "text/plain", "Command sent: " + cmd);
  } else {
    server.send(400, "text/plain", "Missing 'cmd' parameter");
  }
}

// --- Parse incoming serial line from Arduino ---
void parseSerialLine(String line) {
  line.trim();
  if (line.length() == 0) return;

  int tIndex = line.indexOf("TEMP:");
  int hIndex = line.indexOf("HUM:");
  int g1Index = line.indexOf("MQ1:");
  int g2Index = line.indexOf("MQ2:");

  if (tIndex >= 0 && hIndex >= 0 && g1Index >= 0 && g2Index >= 0) {
    int comma1 = line.indexOf(',', tIndex);
    int comma2 = line.indexOf(',', hIndex);
    int comma3 = line.indexOf(',', g1Index);

    latestTemp = line.substring(tIndex + 5, comma1).toFloat();
    latestHum  = line.substring(hIndex + 4, comma2).toFloat();
    latestGas1 = line.substring(g1Index + 4, comma3).toInt();
    latestGas2 = line.substring(g2Index + 4).toInt();

    Serial.println("Parsed -> TEMP: " + String(latestTemp) +
                   " HUM: " + String(latestHum) +
                   " GAS1: " + String(latestGas1) +
                   " GAS2: " + String(latestGas2));
  }
}

void setup() {
  Serial.begin(9600);      // Debug
  arduinoSerial.begin(9600); // Arduino communication
  connectWiFi();

  server.on("/sensors", handleSensors);
  server.on("/control", handleControl); // Add control endpoint
  server.begin();

  Serial.println("Web server started!");
}

void loop() {
  server.handleClient();

  if (arduinoSerial.available()) {
    String line = arduinoSerial.readStringUntil('\n');
    parseSerialLine(line);
  }
}