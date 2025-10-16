//This code is meant to be used with Arduino IDE for an ESP32 microcontroller
//Does not impact repo

void setup() {
  Serial.begin(115200); // Start serial communication at 115200 baud
  Serial.println("ESP32 Ready to Receive Data");
}

void loop() {
  if (Serial.available()) {
    String receivedData = Serial.readStringUntil('\n'); // Read data until newline
    Serial.print("Received: ");
    Serial.println(receivedData); // Echo back the received data
  }
}