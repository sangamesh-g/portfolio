# MediQwik 2.0
A Django workflow prototype connecting patients, doctors and hospitals through scheduling and clinical records.
## The engineering problem
One appointment has meaning in three different places. A patient sees a booking, a doctor sees a schedule and a hospital manages availability. Those views need a consistent account of who holds a slot.
## A decision about boundaries
The prototype keeps accounts, appointments, hospitals and records in a Django modular monolith backed by SQLite. Role-specific views share a data model. A booking can therefore validate a slot and persist the appointment and availability change inside one transaction.
## A useful failure case
Cancellation releases the slot status but retains a one-to-one appointment link. A later booking can still fail its uniqueness check. A user-visible “available” flag and the database constraint need to agree across the full lifecycle.
## Where machine learning fits
The symptom checker calls a bundled classifier and uses CSV lookups. Its role here is to demonstrate model integration in a web workflow. The active model’s training provenance, clinical validity and performance have not been established.
## Evidence and scope
The source includes role-based dashboards, PDF generation and emergency access records. The audit reported passing Django checks and two account tests. Live ambulance dispatch, clinical deployment and end-to-end concurrency guarantees remain unverified.
## What I would test next
Exercise book, cancel and rebook against the same slot, then repeat with competing bookings. Check the stored relationship and the availability shown to each role after every transition.