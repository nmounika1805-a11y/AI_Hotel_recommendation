FROM eclipse-temurin:17-jdk AS build

WORKDIR /app
COPY src ./src
RUN mkdir -p out \
    && find src -type f -name '*.java' -print0 \
    | xargs -0 javac --add-modules jdk.httpserver -d out

FROM eclipse-temurin:17-jre

WORKDIR /app
COPY --from=build /app/out ./out
COPY frontend ./frontend

ENV PORT=8080
EXPOSE 8080

CMD ["java", "--add-modules", "jdk.httpserver", "-cp", "out", "server.HotelServer"]
