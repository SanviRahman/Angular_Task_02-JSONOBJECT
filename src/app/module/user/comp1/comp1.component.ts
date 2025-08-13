import { Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-comp1',
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css']
})
export class Comp1Component implements OnInit {

  htmlString: string = ''; // এখানে HTML টেক্সট স্টোর হবে

  // Service ব্যবহার করার জন্য constructor এ নিচ্ছি
  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    // Service থেকে jsonData1 নিচ্ছি (1 দিলে jsonData1, 2 দিলে jsonData2...)
    let selectedData = this.dataService.getData(4);

    // প্রথম element থেকে HTML বানানো শুরু
    this.htmlString = this.generateHTML(selectedData[0], 0);
  }

  // HTML বানানোর ফাংশন
  generateHTML(node: any, level: number): string {
    let space = '  '.repeat(level); // কতটা স্পেস দিব সেটা লেভেল দিয়ে ঠিক করছি
    let html = '';

    // যদি node এর নাম থাকে তাহলে <tag> ওপেন করব
    if (node.name) {
      html += `${space}<${node.name}>`;

      // যদি টেক্সট থাকে তাহলে সেটাও যোগ করব
      if (node.text) {
        html += node.text;
      }

      // যদি child থাকে তাহলে তাদের জন্য আবার একই কাজ করব (recursion)
      if (node.child && node.child.length > 0) {
        html += '\n'; // ওপেনিং ট্যাগের পরে newline
        for (let child of node.child) {
          html += this.generateHTML(child, level + 1);
        }
        html += `${space}</${node.name}>\n`; // সব child এর পর closing tag
      } else {
        // যদি কোন child না থাকে তাহলে একই লাইনে close করব
        html += `</${node.name}>\n`;
      }
    }

    return html; // তৈরি করা HTML রিটার্ন করব
  }
}
