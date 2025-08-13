import { Injectable } from '@angular/core';

import jsonData1 from '../../assets/data01.json';
import jsonData2 from '../../assets/data02.json';
import jsonData3 from '../../assets/data03.json';
import jsonData4 from '../../assets/data04.json';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }

  getData(set: number) {
    switch (set) {
      case 1: return jsonData1;
      case 2: return jsonData2;
      case 3: return jsonData3;
      case 4: return jsonData4;
      default: return jsonData1;
    }
  }
}