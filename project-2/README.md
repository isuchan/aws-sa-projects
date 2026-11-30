## <div align="center">:battery:High Availability Design on AWS:cloud:</div>
**A project to demostrate the reliability pillar of AWS well-architected framework by designing the high available infrastructure.**

## :book: About
Reliability pillar is an architecture guideline that focuses on the ability of a workload to perform its intended function correctly and consistently when it is expected to. In this project we will re-architect a traditional application deployment where it lacks of fault-tolerance and high-availability. We will start by deploying a flash-sale application for an e-commerce flash campaign without fault-tolerance where if any of EC2 or RDS instance is down there will be a loss of access to customer transaction data.

## :arrow_up_down:Architectural Diagram
![Alt text](https://ichwanchandra.com/blog/wp-content/uploads/2026/06/reliability-pillar-diagram.drawio.png)

![Alt text](https://ichwanchandra.com/blog/wp-content/uploads/2026/08/image.png)

## :gear: AWS Services Used
* **EC2** - launching EC2 instance within auto-scaling feature
* **Application Load Balancer (ALB)** - distribute traffic and health monitoring on EC2 instance
* **RDS (Multi-AZ)** - serving the relatinal database with multi-AZ
* **Route 53** - enabling the health check on ALB before route the traffic
* **S3** - the backup for DNS failover if the whole app infra is unhealthy
* **EFS** - storing the shareable EC2 to ensure persistent config file

## :dart: Goals
* Setup Multi-AZ EC2 and Multi-AZ RDS for fault tolerance
* Enable Auto-healing EC2 via health-check and Auto-scaling Group
* Setup failover on Route 53 DNS
* Utilize file sharing on EFS

## :scroll: Project Walkthrough
Read the step-by-step walkthrough [here](https://ichwanchandra.com/blog/aws-solutions-architect-project-reliability-part-1/)