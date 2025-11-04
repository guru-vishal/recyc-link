#include <Servo.h>
#include <DHT.h>

// --- Servo Pins ---
#define SERVO_REC 9
#define SERVO_NON 10

// --- Sensor Pins ---
#define MQ7_REC A0
#define MQ7_NON A3
#define LM35_PIN A1
#define DHT_PIN 3
#define DHTTYPE DHT22

// --- Actuators ---
#define LED_PIN 6
#define BUZZER_PIN 7
#define GAS_THRESHOLD 300

// --- Servos ---
Servo servoRec;
Servo servoNon;

// --- DHT Sensor ---
DHT dht(DHT_PIN, DHTTYPE);

bool isOpenRec = false;
bool isOpenNon = false;

// --- Helper to read LM35 ---
float lm35Reading() {
  int val = analogRead(LM35_PIN);
  float voltage = val * (5.0 / 1023.0);
  return voltage * 100;  // LM35: 10 mV/°C
}

// --- Servo Control Time ---
#define OPEN_TIME 1000   // ms for full lid open
#define CLOSE_TIME 1000  // ms for full lid close

void setup() {
  Serial.begin(9600);

  // Attach servos
  servoRec.attach(SERVO_REC);
  servoNon.attach(SERVO_NON);

  // Stop servos by default
  servoRec.write(90);
  servoNon.write(90);

  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);

  dht.begin();
  Serial.println("Smart Bin Ready (Remote Control Only)!");
}

void openLid(Servo &servo) {
  servo.write(180);  // rotate forward
  delay(OPEN_TIME);
  servo.write(90);  // stop
}

void closeLid(Servo &servo) {
  servo.write(0);  // rotate backward
  delay(CLOSE_TIME);
  servo.write(90);  // stop
}

void loop() {
  // --- Check Serial Commands from NodeMCU ---
  while (Serial.available()) {
    String cmd = Serial.readStringUntil('\n');
    cmd.trim();

    if (cmd == "OPEN_REC" && !isOpenRec) {
      openLid(servoRec);
      isOpenRec = true;
    } else if (cmd == "OPEN_NON" && !isOpenNon) {
      openLid(servoNon);
      isOpenNon = true;
    } else if (cmd == "CLOSE_REC" && isOpenRec) {
      closeLid(servoRec);
      isOpenRec = false;
    } else if (cmd == "CLOSE_NON" && isOpenNon) {
      closeLid(servoNon);
      isOpenNon = false;
    } else if (cmd == "CLOSEALL") {
      if (isOpenRec)
        closeLid(servoRec);
      if (isOpenNon)
        closeLid(servoNon);
      isOpenRec = false;
      isOpenNon = false;
    }
  }

  // --- Read Sensors ---
  int gasRec = analogRead(MQ7_REC);
  int gasNon = analogRead(MQ7_NON);
  float temp = lm35Reading();
  float hum = dht.readHumidity();
  if (isnan(hum)) hum = 0;

  // --- Gas Alert ---
  if (gasRec > GAS_THRESHOLD || gasNon > GAS_THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    digitalWrite(BUZZER_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
    digitalWrite(BUZZER_PIN, LOW);
  }

  // --- Send Sensor Data (clean format for NodeMCU) ---
  // Format: TEMP:xx,HUM:xx,MQ1:xx,MQ2:xx
  String serialLine = "TEMP:" + String(temp, 1) + ",HUM:" + String(hum, 1) + ",MQ1:" + String(gasRec) + ",MQ2:" + String(gasNon);

  Serial.println(serialLine);

  delay(2000);  // Send every 2 seconds
}