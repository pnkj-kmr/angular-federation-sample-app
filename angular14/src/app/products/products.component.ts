import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products = [
    {
      name: 'Infraon Infinity',
      description: 'An all-in-one platform to infinitely accelerate IT & business transformation',
      icon: '🚀'
    },
    {
      name: 'Infraon Assets',
      description: 'Improve asset control, monitoring, lifecycle & expenses management',
      icon: '📦'
    },
    {
      name: 'Infraon AIOps',
      description: 'Enable superior IT operations & observability with AI/ML power',
      icon: '🤖'
    },
    {
      name: 'Infraon ITIM/IMS',
      description: 'Visualize interface bandwidth/utilization, disks, fans & other hardware health',
      icon: '📊'
    },
    {
      name: 'Infraon NCCM',
      description: 'Define, authorize & track change/compliance across the network infrastructure',
      icon: '🔒'
    },
    {
      name: 'Infraon SecuRA',
      description: 'Ensure total security with a remote access & privilege platform',
      icon: '🛡️'
    },
    {
      name: 'Infraon ITSM',
      description: 'Ensure seamless incident management with a workflow automator',
      icon: '⚙️'
    },
    {
      name: 'Infraon OSS',
      description: 'Reduce business, financial & technical risks with a multi-vendor platform',
      icon: '🌐'
    }
  ];
}
