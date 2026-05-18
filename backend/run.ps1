$env:JAVA_HOME = "C:\Users\User\.p2\pool\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_21.0.10.v20260205-0638\jre"
$mvn = ".\apache-maven-3.9.6\bin\mvn.cmd"

Write-Host "Starting SkillSwap backend using Maven..." -ForegroundColor Green
& $mvn spring-boot:run
