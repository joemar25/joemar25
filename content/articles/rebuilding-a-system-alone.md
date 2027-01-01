---
title: Rebuilding a system alone
summary: The old system was failing and nobody was maintaining it. I started again from scratch, one user story at a time.
category: Professional practice
published: true
---

I am the sole developer at a logistics company. When I took on the work, the system they had was failing. It had no maintenance, and people still needed it to do their jobs every day.

I decided to build a new one from scratch.

## How the work moves

The company delivers mail packs. Staff at the main office assign them to couriers as dispatches, and the mail packs go out to each area for delivery. Everything in the system follows that path.

## What was going wrong

- **The data was not in one place.** There was no central database.
- **The sync missed things.** Some of the details people needed never came across.
- **Photos were getting corrupted.** Images sent from phones were saved on the server and became unreadable.
- **The system was unstable.** It worked at times and struggled at others. If the database server was not restarted properly, the system became unusable.

## Starting with the people who use it

I followed user stories. Each one says who needs something, what they need to do and why. That told me what to build next, and it kept me from building things nobody asked for.

## One system became four

The work does not happen in one place, so one app was not enough.

- The [web system](/projects/courier-operations) runs the whole operation, from pickup to pay.
- The [mobile app](/projects/courier-mobile) is for couriers on the road.
- The [desktop app](/projects/courier-desktop) is for main office staff, who assign mail packs to couriers. It connects to a server inside the office, so work continues without internet.
- The [sync app](/projects/hub-data-sync) keeps the office and the cloud up to date with each other.

## What changed

- There is now one main database, and the office copy is kept in step with it.
- The new sync remembers where it stopped. If it cannot tell which change is right, it asks a person instead of guessing.
- Delivery photos go from the mobile app to cloud storage (Amazon S3) instead of being saved on the server.
- Delivery updates from the mobile app show on the web system in real time. Without signal, they wait on the phone and are sent later.

## Where it is now

The new system works much better than the one before. I am proud of that, and I am still improving it.

If you have a system that is hard to keep running, [tell me about it](/contact). I would be glad to listen.
