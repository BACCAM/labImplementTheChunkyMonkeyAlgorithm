function chunkArrayInGroups(arr, num) {
    let twodArray = [];
    let start = 0;
    
      for(let i = 1; i <= (arr.length/num)+1; i++) {
        let chunk = arr.slice(start, num*i);
        twodArray.push(chunk);
        start=num*i;
      }
      for(let i = 0; twodArray.length >= arr.length/num+1; i++){
        twodArray.pop();
      }
      return twodArray;
    }
    
    console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 2));