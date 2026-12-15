# Live phone → phone demo (simulation)

Two phones join the laptop by QR code. Phone 1 (Alice) types a number; the laptop plays the
BB84 loading cinematic (number → bits → photons → sifting + QBER → key → XOR encrypt → decrypt);
the same number then appears on phone 2 (Bob).

**Simulation:** BB84 bookkeeping and the XOR are really computed in the browser on an ideal channel
(no hardware, no Eve), but the "encryption" is illustrative, not production security.

## Run it (laptop + 2 phones on the same Wi-Fi)
1. Install Node.js 18+ (nodejs.org). No `npm install` needed.
2. In the repo folder run: `node demo/server.js`
3. On the laptop open **http://localhost:8080/demo/** (go full-screen with F11).
4. Scan the QR code with phone 1, then phone 2. First phone = Alice, second = Bob.
5. On Alice's phone type a number and press SEND SECURELY. Watch the laptop; the number appears on Bob's phone.

Tips: if the QR does not open on the phone, click the address under the QR to cycle through the laptop's
network addresses. Allow Node through the firewall if asked. Phone browsers or hotspots with "client isolation"
(some college Wi-Fi) block phone→laptop traffic: use the laptop's own hotspot or a phone hotspot instead.
Use `PORT=9000 node demo/server.js` to change the port. "Preview without phones" runs the cinematic alone.
