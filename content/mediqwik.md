# MediQwik 2.0
A Django prototype that lets patients book appointments and hospitals and doctors manage those appointments.
## Keeping bookings consistent
I built role-specific views over shared records. Booking validates the slot and saves the appointment and availability change in one transaction. Rebooking a cancelled slot and simultaneous booking still need tests.
## Keeping track of records
I added PDF generation and logging for emergency access to records. The project also includes a symptom-model integration demo. The model was not clinically validated and this is not a clinical service.
