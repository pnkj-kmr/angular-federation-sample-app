import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-platform',
  standalone: true,
  imports: [NgFor],
  templateUrl: './platform.component.html',
  styleUrls: ['./platform.component.css']
})
export class PlatformComponent {
  modules = [
    {
      name: 'Client Management',
      description: 'Effortlessly manage clients, streamline communication, and boost service delivery quality.',
      icon: '👥'
    },
    {
      name: 'Service Desk',
      description: 'Effectively manage IT support with an intelligent Service Desk feature, ensuring quick, seamless issue resolution.',
      icon: '🎫'
    },
    {
      name: 'Contract and Billing',
      description: 'Streamline contracts and billing with ease and enable accurate invoicing and seamless financial management.',
      icon: '💰'
    },
    {
      name: 'IT Documentation',
      description: 'Centralize and simplify IT documentation, ensuring organized, accessible, and updated info for smooth IT management.',
      icon: '📄'
    },
    {
      name: 'Endpoint Management',
      description: 'Leverage windows management, access control, mobile support, KPI metric dashboards, geo map support, etc.',
      icon: '💻'
    },
    {
      name: 'Network Monitoring',
      description: 'Enable network discovery, inventory and topology, link and device monitoring, bandwidth monitoring, etc.',
      icon: '🌐'
    },
    {
      name: 'Server Monitoring',
      description: 'Easily manage servers while monitoring hypervisors/clusters, application availability, etc.',
      icon: '🖥️'
    },
    {
      name: 'Availability Monitoring',
      description: 'Get complete URL availability monitoring, port availability monitoring, API availability monitoring, etc.',
      icon: '✅'
    }
  ];
}
