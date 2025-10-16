    //Simple Web Serial API example
    //Code will attempt to connect to ESP32 microcontroller and proceed to send data when user submits input
    let port;
    let writer;

    document.getElementById('connect').addEventListener('click', async () => {
      try {
        port = await navigator.serial.requestPort(); // Request a serial port
        await port.open({ baudRate: 115200 }); // Open the port
        writer = port.writable.getWriter();
        alert('Connected to ESP32!');
      } catch (err) {
        console.error('Error connecting to ESP32:', err);
      }
    });

    document.getElementById('send').addEventListener('click', async () => {
      const data = document.getElementById('dataToSend').value + '\n';
      const encoder = new TextEncoder();
      await writer.write(encoder.encode(data)); // Send data to ESP32
      alert('Data sent!');
    });