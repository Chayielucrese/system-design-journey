---
title: Introduction to System Design
description: Foundations of system design, High-Level vs. Low-Level Design, and trade-offs.
outline: deep
---

# Introduction to System Design
::: info Learning in public
I'm early in my system design journey, so this is my current understanding. I expect to revisit and correct parts of it as I learn more.
:::

Systems are composed of many interacting components such as **CDNs, load balancers, API servers, caches, message queues, and databases** that work together to create a seamless workflow. However, knowing these building blocks exist is only half the battle. A good engineer also knows **which** component to use, **why** it is needed, and **how** to connect it without over-engineering. That is where system design comes in.

::: info Definition
**System design** is the skill of choosing the right components and putting them in the right place to solve a real-world software problem.
:::

Think of it like building a house: writing code is laying the bricks and wiring the lights, while **system design** is the blueprint that ensures the foundation holds, the plumbing reaches every floor, and the roof doesn't collapse when more people move in.

## A Quick Example: A Luxury Car Booking App

Suppose we are building a **booking app for luxury cars**. Before we write a single line of code or pick a database, we need to step back and answer a few foundational questions:

* **What are we building?**
* **What qualities should the app have?** 

---

## The Two Types of System Design

System design generally happens at two different zoom levels: **High-Level Design (HLD)** and **Low-Level Design (LLD)**.

| Aspect | High-Level Design (HLD) | Low-Level Design (LLD) |
| :--- | :--- | :--- |
| **Zoom Level** | Bird's-eye view (the entire system) | Microscope view (inside a single service) |
| **Core Focus** | Components, data flow, scaling, and infrastructure | Classes, objects, interfaces, methods, and exact logic |
| **Key Question** | *"How do requests flow from the user's phone to the database under heavy load?"* | *"How do we structure the `Reservation` class and prevent two users from booking the same car?"* |
| **Typical Output** | Architecture diagrams, database choices, API boundaries | Class diagrams, sequence diagrams, database schemas, design patterns |

### 1. High-Level Design (HLD)

**High-Level Design** maps out the system as a whole. It establishes the overall architecture by identifying the main components, how they communicate, where data is stored (e.g., SQL vs. NoSQL), and what non-functional qualities (speed, reliability, scalability) the application needs to achieve.

Here is a simple HLD picture of our luxury car booking app:

![Luxury Car Booking App System Architecture](/.vitepress/theme/intro1.png)

::: tip How the CDN Flow Works
When a user requests a car photo, it hits the **CDN** first. On a **cache hit**, the CDN serves the photo instantly. On a **cache miss**, it fetches the original from **Object Storage**, caches a copy, and sends it back. Meanwhile, when an admin uploads a new photo, the **API Server** saves it directly to Object Storage.
:::

### 2. Low-Level Design (LLD)

**Low-Level Design** zooms into the internal implementation of each component identified in the HLD. It defines the **classes, objects, interfaces, methods, and database tables**—and how they collaborate to deliver a specific feature. For example, inside the Booking API Server, LLD decides how `LuxuryCar`, `Booking`, and `PaymentService` interact when a customer hits *"Confirm Reservation."*

---

## The Golden Rule: Every Solution Has a Cost

::: warning Trade-offs Matter
There is no "perfect" architecture. System design is about **making decisions and understanding their trade-offs**, because every solution you introduce comes with a new set of problems.
:::

* Add a **cache** to make car listings load faster → now you have to worry about **stale data** (showing a car as available when it was just booked).
* Add **multiple servers** behind a load balancer for high availability → now you need a way to share user sessions and handle **concurrency** across servers.
* Add **microservices** so teams can work independently → now you deal with **network latency** and harder debugging.

I learned that, good engineers don't look for zero problems; they choose the problems they are best equipped to manage. To be honest, this is very exciting!

---

## Where Do We Go From Here?

Returning to our luxury car booking app: how do we actually move from a blank page to a working architecture? Before picking any server, cache, or database, we first need to answer a structured set of questions.

👉 **Next Chapter:** [Chapter 1 — Answering the Framework](./framework)