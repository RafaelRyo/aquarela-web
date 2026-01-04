import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true, // 🔥 OBLIGATORIO
  imports: [CommonModule, RouterLink], // 🔥 OBLIGATORIO
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}

