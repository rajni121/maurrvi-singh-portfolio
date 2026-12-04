import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface CraftPillar {
  number: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

interface FeaturedFrame {
  src: string;
  alt: string;
  tag: string;
  title: string;
}

interface Milestone {
  step: string;
  phase: string;
  title: string;
  summary: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, RevealOnScrollDirective],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly emailAddress = 'vishakhaasingh24@gmail.com';
  readonly instagramUrl = 'https://www.instagram.com/maurrvisingh6?igsi=MWl4d25qZDJzMGcxaQ==';
  copiedEmail = false;

  readonly craftPillars: CraftPillar[] = [
    {
      number: '01',
      icon: 'bi-film',
      title: 'Cinema & Film',
      subtitle: 'Screen Performance',
      description:
        'Bringing authenticity, emotional nuance, and quiet depth to film projects and narrative storytelling.',
    },
    {
      number: '02',
      icon: 'bi-camera',
      title: 'Editorial & Modeling',
      subtitle: 'Visual Storytelling',
      description:
        'Collaborating with photographers and creative directors across fashion, bridal, traditional, and contemporary campaigns.',
    },
    {
      number: '03',
      icon: 'bi-award',
      title: 'Stage & Advertisements',
      subtitle: 'Live & Commercial',
      description:
        'Rooted in award-winning drama and stage competitions, extending into expressive commercial advertisements.',
    },
  ];

  readonly featuredFrames: FeaturedFrame[] = [
    {
      src: 'assets/images/black&white.jpg',
      alt: 'Maurrvi Singh monochrome editorial portrait',
      tag: 'MONOCHROME',
      title: 'Timeless Frame',
    },
    {
      src: 'assets/images/Pink_saree.jpg',
      alt: 'Maurrvi Singh in pink saree',
      tag: 'TRADITIONAL',
      title: 'Grace in Drape',
    },
    {
      src: 'assets/images/WhiteGown.jpg',
      alt: 'Maurrvi Singh in white gown',
      tag: 'EDITORIAL',
      title: 'Quiet Elegance',
    },
    {
      src: 'assets/images/lahenga.jpg',
      alt: 'Maurrvi Singh in traditional lehenga',
      tag: 'HERITAGE',
      title: 'Rooted Poise',
    },
  ];

  readonly milestones: Milestone[] = [
    {
      step: '01',
      phase: 'THE BEGINNING',
      title: 'Roots Near Varanasi',
      summary:
        'Shaped by family values, discipline, and early schooling near Varanasi, Uttar Pradesh — building confidence one step at a time.',
    },
    {
      step: '02',
      phase: 'PREPARATION',
      title: 'Post-Graduation & Growth',
      summary:
        'Completed post-graduation in Varanasi while cultivating communication, presence, and everyday creative discipline.',
    },
    {
      step: '03',
      phase: 'STAGE & RECOGNITION',
      title: 'Drama & Stage Awards',
      summary:
        'Discovered the power of expression through drama and stage competitions, earning awards that turned passion into direction.',
    },
    {
      step: '04',
      phase: 'SCREEN & BEYOND',
      title: 'Advertisements & Cinema',
      summary:
        'Expanded into commercial advertisements, modeling shoots, and selected film projects — continuing to learn behind and in front of the camera.',
    },
  ];

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.emailAddress).then(() => {
        this.copiedEmail = true;
        setTimeout(() => {
          this.copiedEmail = false;
        }, 2500);
      });
    }
  }
}
