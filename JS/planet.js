
function overView(planetName){
        DataUpload('<%=planetDetails%>','<%= planetDetails.overview%>',`/Images/assets/planet-${planetName}.svg`,"overview",'<%= color%>');
}
function internal(planetName){
    console.log('<%= planetDetails.overview%>')
        DataUpload('<%=planetDetails%>','<%= planetDetails.internal%>',`/Images/assets/planet-${planetName}-internal.svg`,"internal",'<%= color%>');
}
function surface(planetName){
        DataUpload('<%=planetDetails%>','<%= planetDetails.surface%>',`/Images/assets/planet-${planetName}.svg`,`/Images/assets/geology-${planetName}.png`,"surface",'<%= color%>');
}
function DataUpload(planetOb,des,pic1,pic2,idname,col){
    // document.getElementById('head').innerText=planetOb.title;
    // document.getElementById('para').innerText=des;
    // document.getElementById('rotTime').innerText=planetOb.RotaionTime;
    // document.getElementById('revTime').innerText=planetOb.RevolutionTime;
    // document.getElementById('radius').innerText=planetOb.Radius;
    // document.getElementById('avtemp').innerText=planetOb.Temp;
    // document.getElementById('planetImage').src=pic1;
    // document.getElementById('planetImage2').src=pic2;
    // document.getElementById(idname).style.background=col;

}