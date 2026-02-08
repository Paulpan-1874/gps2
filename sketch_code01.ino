#include <SoftwareSerial.h>

SoftwareSerial simSerial(5, 4); // RX=5, TX=4

void setup() {
  Serial.begin(115200);
  simSerial.begin(115200);
  delay(2000);
  
  Serial.println("启动GPS定位...");
  
  // 开启GPS
  sendATCommand("AT+MGPSC=1");
  delay(2000);

  // 关闭NMEA数据输出
  sendATCommand("AT+MGPSGET=ALL,0");
  delay(500);
  
  Serial.println("GPS已开启，开始查询定位...");
}

void loop() {
  // 每隔5秒查询一次GPS位置
  sendATCommand("AT+GPSST");
  delay(5000);
}

// 发送 AT 指令并打印响应
void sendATCommand(String cmd) {
  Serial.println("Send: " + cmd);
  simSerial.println(cmd);
  delay(200);
  
  while (simSerial.available()) {
    String response = simSerial.readStringUntil('\n');
    Serial.println("Response: " + response);
  }
}
