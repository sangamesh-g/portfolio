# MediQwik 2.0
MediQwik 2.0 is a full-stack healthcare platform prototype connecting patients, doctors, and hospitals. It brings together nearby hospital search, scheduling, patient records and history, hospital departments and bed availability, and emergency and ambulance requests. Django Channels WebSockets are designed to share hospital data updates in real time.
## Keeping bookings consistent
I built role-specific views over shared records. Booking validates the slot and saves the appointment and availability change in one transaction. Rebooking a cancelled slot and simultaneous booking still need tests.
## Keeping track of records
I added PDF generation and logging for emergency access to records. The project also includes a symptom-model integration demo. The model was not clinically validated and this is not a clinical service.


