import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [NgFor],
  templateUrl: './solutions.component.html',
  styleUrls: ['./solutions.component.css']
})
export class SolutionsComponent {
  solutions = [
    {
      title: 'Optimize Infrastructure & Operations',
      description: 'Infraon helps streamline IT operations by offering a single platform to manage networks, servers, applications, and assets. It utilizes automation and real-time insights to minimize manual workloads and enhance responsiveness.'
    },
    {
      title: 'Industry-Specific Solutions',
      description: 'Built for industries with large, distributed IT environments, such as telecom, BFSI, manufacturing, public sector, and healthcare. Each industry benefits from Infraon\'s modular architecture that adapts to its operational and regulatory needs.'
    },
    {
      title: 'Easy Integration',
      description: 'Infraon is built with interoperability in mind. It supports integrations through APIs, webhooks, and plug-ins for commonly used enterprise tools. IT teams can extend current workflows without replacing existing systems.'
    },
    {
      title: 'SMB-Friendly',
      description: 'Infraon provides flexible deployment options suited for SMBs, including SaaS-based models with modular features. This gives smaller teams access to enterprise-grade tools without overpaying. As needs grow, the platform can scale.'
    },
    {
      title: 'Security & Compliance',
      description: 'Infraon comes with multiple layers of security, such as encrypted data storage, multi-level user access, and detailed audit trails. Role-based permissions limit exposure to sensitive systems while monitoring tools detect anomalies early.'
    },
    {
      title: 'Dedicated Support',
      description: 'New customers receive dedicated onboarding support, including technical setup guidance, product training, and access to detailed documentation. Infraon\'s team offers email, phone, and chat-based support with defined SLAs.'
    }
  ];
}
